// test/unit/versionPolicy.test.ts
// 版本约束：gradle 的 versionCode 推导、版本号格式、平台依赖钉死。CI 的 version-policy 任务跑同一份实现。

import { describe, expect, it } from 'vitest';
import { fileURLToPath } from 'node:url';
import {
    checkVersionPolicy,
    isPinnedSpec,
    matchesReleaseCodeScheme,
    parseVersion,
    releaseCodeOf,
    versionCodeOf,
    versionNumberIssues,
} from '../../ci/checkVersionPolicy.ts';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));

describe('versionCode 推导与 android/app/build.gradle 一致', () => {
    it('三段版本号', () => {
        expect(versionCodeOf('0.7.22')).toBe(702200);
    });

    it('第四位也进 versionCode', () => {
        expect(versionCodeOf('0.7.19.1')).toBe(701901);
    });

    it('patch 到三位数被截断，与上一版同 code', () => {
        expect(versionCodeOf('0.7.100')).toBe(versionCodeOf('0.7.99'));
    });
});

describe('版本号约束', () => {
    it('只接受 A.B.C 与 A.B.C.D', () => {
        expect(parseVersion('0.7.22')).toEqual({ major: 0, minor: 7, patch: 22, build: 0 });
        expect(parseVersion('0.7.22.3')).toEqual({ major: 0, minor: 7, patch: 22, build: 3 });
        expect(parseVersion('v0.7.22')).toBeNull();
    });

    it('patch/build 超过两位要报出来', () => {
        expect(versionNumberIssues('0.7.22')).toEqual([]);
        expect(versionNumberIssues('0.7.100')).toHaveLength(1);
        expect(versionNumberIssues('0.7.22.100')).toHaveLength(1);
    });
});

describe('正式版的安卓 versionCode 编码约定', () => {
    it('按推导码 ×10 生成（v0.7.41 起的写法）', () => {
        expect(releaseCodeOf({ major: 0, minor: 7, patch: 31, build: 0 })).toBe(7031000);
        expect(releaseCodeOf({ major: 0, minor: 7, patch: 32, build: 0 })).toBe(7032000);
        expect(releaseCodeOf({ major: 0, minor: 7, patch: 34, build: 0 })).toBe(7034000);
        expect(releaseCodeOf({ major: 0, minor: 7, patch: 43, build: 0 })).toBe(7043000);
    });

    it('patch 递增时码必然递增（覆盖安装不会被判为降级）', () => {
        const codes = [31, 32, 33, 34].map(patch => releaseCodeOf({ major: 0, minor: 7, patch, build: 0 }));
        for (let i = 1; i < codes.length; i += 1) expect(codes[i]).toBeGreaterThan(codes[i - 1]);
    });

    it('不合约定的码会被认出来 —— 7030400 比上一版 7032000 还小，装机会报 -25', () => {
        const parsed = { major: 0, minor: 7, patch: 34, build: 0 };
        expect(matchesReleaseCodeScheme(7030400, parsed)).toBe(false);
        expect(matchesReleaseCodeScheme(7034000, parsed)).toBe(true);
    });
});

describe('平台依赖必须钉死', () => {
    it('范围写法不算钉死', () => {
        expect(isPinnedSpec('^4.41.1')).toBe(false);
        expect(isPinnedSpec('~4.41.1')).toBe(false);
        expect(isPinnedSpec('*')).toBe(false);
        expect(isPinnedSpec('latest')).toBe(false);
        expect(isPinnedSpec('file:../x')).toBe(false);
    });

    it('精确版本和带标签的 tarball 算钉死', () => {
        expect(isPinnedSpec('4.41.1')).toBe(true);
        expect(isPinnedSpec('https://github.com/MakcRe/KuGouMusicApi/archive/refs/tags/v1.6.0.tar.gz')).toBe(true);
    });
});

describe('仓库当前状态', () => {
    it('通过全部版本约束', () => {
        expect(checkVersionPolicy(repoRoot)).toEqual([]);
    });
});
