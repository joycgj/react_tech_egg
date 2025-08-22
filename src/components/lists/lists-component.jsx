class Lists extends React.Component {
    render() {
        console.log("Lists 组件渲染");
        // 花括号 {} 是 对象解构 的语法 
        // const { pokemonLists } = this.props; 就是从 this.props 对象里，取出同名属性 pokemonLists，并存到一个同名变量里。
        // 相当于写成 const pokemonLists = this.props.pokemonLists;
        const { pokemonLists } = this.props;
        return (
            <ul>
                {
                    pokemonLists.map(
                        pokemon =>
                            (<li key={pokemon.url}>{pokemon.name}</li>)
                    )
                }
            </ul>
        );
    }
}