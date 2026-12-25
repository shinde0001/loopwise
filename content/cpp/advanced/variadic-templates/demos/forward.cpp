#include <iostream>
#include <string>
#include <utility>

struct Name {
    std::string text;
    explicit Name(std::string t) : text(std::move(t)) {}
    Name(const Name& other) : text(other.text) { std::cout << "copy "; }
    Name(Name&& other) noexcept : text(std::move(other.text)) { std::cout << "move "; }
};

struct Sensor {
    Name name;
    int limit = 0;
    Sensor(Name n, int l) : name(std::move(n)), limit(l) {}
};

template <typename T, typename... Args>
T make_plain(Args&&... args) {
    return T(args...);
}

template <typename T, typename... Args>
T make(Args&&... args) {
    return T(std::forward<Args>(args)...);
}

int main() {
    Sensor a = make_plain<Sensor>(Name{"wind"}, 60);
    std::cout << "| ";
    Sensor b = make<Sensor>(Name{"snow"}, 40);
    std::cout << "| " << a.name.text << " " << b.name.text << "\n";
    return 0;
}
