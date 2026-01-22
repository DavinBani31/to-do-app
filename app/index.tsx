import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {View,Text,TextInput,TouchableOpacity,FlatList,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Todo = {
  id: string;
  title: string;
  done: boolean;
};

export default function TodoPage() {
  const [text, setText] = useState("");
  const [todoList, setTodoList] = useState<Todo[]>([]);

  const storeTodo = async () => {
    if (!text.trim()) return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      title: text,
      done: false,
    };

    const newList = [...todoList, newTodo];

    setTodoList(newList);
    setText("");

    await AsyncStorage.setItem(
      "todos",
      JSON.stringify(newList)
    );

  const getTodo = async () => {
    const data = await AsyncStorage.getItem("todos");
    if (data) {
      setTodoList(JSON.parse(data));
    }
  };

  const removeAll = async () => {
    await AsyncStorage.removeItem("todos");
    setTodoList([]);
  };

  const toggleTodo = async (id: string) => {
    const newList = todoList.map((item) =>
      item.id === id
        ? { ...item, done: !item.done }
        : item
    );

    setTodoList(newList);
    await AsyncStorage.setItem(
      "todos",
      JSON.stringify(newList)
    );
  };

  const deleteTodo = async (id: string) => {
    const newList = todoList.filter(
      (item) => item.id !== id
    );

    setTodoList(newList);
    await AsyncStorage.setItem(
      "todos",
      JSON.stringify(newList)
    );
  };

  useEffect(() => {
    getTodo();
  }, []);

  return (
    <SafeAreaView
      style={{flex: 1, backgroundColor: "#f4f6fa", padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 26,
          fontWeight: "bold",
          marginBottom: 15,
          textAlign: "center",
        }}
      >
        My To Do List
      </Text>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 15,
        }}
      >
        <TextInput
          placeholder="Tambah aktivitas..."
          value={text}
          onChangeText={setText}
          style={{
            flex: 1,
            backgroundColor: "#fff",
            padding: 12,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: "#000000",
          }}
        />

        <TouchableOpacity
          onPress={storeTodo}
          style={{
            marginLeft: 10,
            backgroundColor: "#4f46e5",
            paddingHorizontal: 18,
            borderRadius: 15,
            justifyContent: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>
            +
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todoList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#fff",
              padding: 14,
              borderRadius: 12,
              marginBottom: 10,
              elevation: 2,
            }}
          >
            <TouchableOpacity
              onPress={() => toggleTodo(item.id)}
              style={{
                width: 22,
                height: 22,
                borderRadius: 6,
                borderWidth: 2,
                borderColor: "#4f46e5",
                marginRight: 12,
                backgroundColor: item.done
                  ? "#4f46e5"
                  : "transparent",
              }}
            />

            <Text
              style={{flex: 1,fontSize: 16,
              }}
            >
              {item.title}
            </Text>

            <TouchableOpacity
              onPress={() => deleteTodo(item.id)}
            >
              <Text
                style={{color: "red",fontWeight: "bold",fontSize: 16,
                }}
              >
                ✕
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
} }
