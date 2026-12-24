import ThemeToggle from "./ThemeToggle"

function Header({name, group, theme, onToggle}) {
    return (
        <header className="mb-6 rounded-2xl bg-blue-600 p-8 text-center text-white shadow-lg transition-color duration-300 dark:bg-blue-800">
            <h1 className="text-4xl font-bold">{name}</h1>
            <p className="mt-2 text-lg opacity-90">{group}</p>
            <div className="mt-4 flex justify-center">
                <ThemeToggle theme={theme} onToggle={onToggle} />
            </div>
            </header>
    );
}

export default Header;