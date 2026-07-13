import { useBoard } from '@/stores/useBoard';

export const Board = () => {
    const { boards, createBoard } = useBoard();
    return (
        <div>
            {boards.length > 0 ? (
                boards.map(board => <div>{board.name}</div>)
            ) : (
                <div>暂无数据</div>
            )}
            <button
                className="border-amber-950 bg-black"
                onClick={() =>
                    createBoard({
                        id: `${boards.length + 1}`,
                        name: `第${boards.length + 1}个面板`
                    })
                }
            >
                add
            </button>
        </div>
    );
};
