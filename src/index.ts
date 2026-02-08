export interface Env {
	// 環境変数を定義する場合にここに追加します
}

export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
		const html = `
			<!DOCTYPE html>
			<html>
				<body>
					<h1>Hello from TypeScript Worker!</h1>
					<p>現在時刻: ${new Date().toISOString()}</p>
				</body>
			</html>
		`;

		return new Response(html, {
			headers: {
				'content-type': 'text/html;charset=UTF-8',
			},
		});
	},
};
