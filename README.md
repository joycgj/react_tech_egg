# React入门应该是这样的！！！ 

https://www.bilibili.com/video/BV1be411w7iF/?share_source=copy_web&vd_source=59203eaa2a5b43acef991f52c90c9743


# 不用箭头函数，用传统函数怎么写

```
this.state.pokemons.map( pokemon => ( <li key={pokemon}>{pokemon}</li>)) 
```

好问题 👍
我们把箭头函数写法改成传统函数（function）就行。

你原来的写法是：

```jsx
this.state.pokemons.map(pokemon => (
  <li key={pokemon}>{pokemon}</li>
))
```

---

### 1. 改成传统函数写法（function）：

```jsx
this.state.pokemons.map(function(pokemon) {
  return <li key={pokemon}>{pokemon}</li>;
})
```

---

### 2. 区别解释

* **箭头函数写法**：

  ```js
  pokemon => ( <li key={pokemon}>{pokemon}</li> )
  ```

  * 省略了 `function` 和 `return`（因为用小括号 `()` 包裹返回值）。

* **传统函数写法**：

  ```js
  function(pokemon) {
    return <li key={pokemon}>{pokemon}</li>;
  }
  ```

  * 必须写 `return`，否则不会返回 `<li>`。

---

### 3. 补充：如果需要 `index`，也可以这样写

```jsx
this.state.pokemons.map(function(pokemon, index) {
  return <li key={index}>{pokemon}</li>;
})
```

这里 `index` 就是当前元素在数组里的下标。

---

✅ 所以，**箭头函数是简化写法**，传统函数写法完全等价，只是写得更啰嗦。

要不要我帮你再对比一下 **箭头函数和普通函数在 React 里的 this 绑定区别**？

# React 生命周期

构造 -> 渲染 -> 组件挂载 -> 再次渲染

react.development.js:199 Warning: Each child in a list should have a unique "key" prop.

报错的原因是因为初始数组是由字符串组成的：["皮卡丘","杰尼龟","小火龙"]，而不是由对象组成的，根本就获取不到对应的值，根本就没有pokemon.url属性值。只需要在开始的时候把数组设置为空。

# 在html中调用类方法的时候，要加上this

#  pokemonLists 为什么要加花括号呢

```
const { pokemonLists } = this.props;
```

好问题 👍
你问的这行代码：

```js
const { pokemonLists } = this.props;
```

为什么要加花括号 `{}`？

---

### 1. 背景：普通写法

如果不用花括号，我们会这样写：

```js
const pokemonLists = this.props.pokemonLists;
```

意思是从 `this.props` 对象里取出 `pokemonLists` 这个属性。

---

### 2. 花括号 `{}` 的作用

这是一种 **解构赋值（destructuring assignment）** 的写法。

```js
const { pokemonLists } = this.props;
```

等价于：

```js
const pokemonLists = this.props.pokemonLists;
```

只是写法更简洁。

---

### 3. 再举几个例子

假设有一个对象：

```js
const props = {
  pokemonLists: [ { name: "皮卡丘", url: "/pikachu" } ],
  title: "宝可梦列表"
};
```

#### 普通写法：

```js
const pokemonLists = props.pokemonLists;
const title = props.title;
```

#### 解构写法：

```js
const { pokemonLists, title } = props;
```

这样同时取出了两个属性，代码更短。

---

### 4. 总结

* 花括号 `{}` 是 **对象解构** 的语法。
* `const { pokemonLists } = this.props;` 就是从 `this.props` 对象里，取出同名属性 `pokemonLists`，并存到一个同名变量里。
* 相当于写成 `const pokemonLists = this.props.pokemonLists;`。

---

要不要我帮你再扩展解释一下 **解构赋值还能改名字**（比如把 `this.props.pokemonLists` 取出来存在一个叫 `lists` 的变量里）？



