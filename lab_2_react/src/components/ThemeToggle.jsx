function ThemeToggle({ theme, onToggle }) {
    return (
        <button
        type="button"
        onClick={onToggle}
        className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow transition hover:bg-slate-200 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600">
        {theme === "dark" ? "Світла тема" : "Темна тема"}
        </button>
    );
}

export default ThemeToggle;