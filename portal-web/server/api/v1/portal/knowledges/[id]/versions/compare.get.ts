/**
 * 获取知识版本对比
 * GET /api/v1/portal/knowledges/:id/versions/compare
 */
import type { VersionCompareResponse } from '~~/shared/types/knowledge'

export default defineEventHandler(async (event): Promise<ApiResponse<VersionCompareResponse>> => {
    const id = getRouterParam(event, 'id')
    const query = getQuery(event)
    const oldVersionId = query.oldVersionId as string
    const newVersionId = query.newVersionId as string

    if (id === 'k001') {
        // 模拟版本对比数据
        return {
            code: 200,
            data: {
                oldVersion: {
                    versionId: oldVersionId,
                    version: 'v2.0',
                    content: '旧版本内容...'
                },
                newVersion: {
                    versionId: newVersionId,
                    version: 'v2.1',
                    content: '新版本内容...'
                },
                diffs: [
                    {
                        type: 'modified',
                        section: '第三章 架构设计',
                        oldContent: '原架构设计内容',
                        newContent: '新架构设计内容'
                    }
                ]
            },
            message: 'success'
        }
    }

    return {
        code: 404,
        data: {} as VersionCompareResponse,
        message: '知识不存在'
    }
})
