/* @refresh reload */
import "./index.css";
import { render } from "solid-js/web";

const App = () => {
  return (
    // Tailwindクラスでスタイリングしています
    <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div class="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-4">
        <h1 class="text-3xl font-bold text-blue-600">
          成功！
        </h1>

        <p class="text-gray-700 leading-relaxed">
          Tailwind CSS が正常に読み込まれています。<br />
          このカードは、flexbox、shadow、rounded
          クラスを使用してスタイリングされています。
        </p>

        <button
          type="button"
          class="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          動作確認ボタン
        </button>

        <div class="pt-4 border-t border-gray-200">
          <p class="text-xs text-gray-400 text-center">
            Deno + SolidJS + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
};

const root = document.getElementById("root");

if (root) {
  render(() => <App />, root);
}
