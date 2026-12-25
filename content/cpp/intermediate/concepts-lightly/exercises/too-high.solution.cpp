#include <iostream>
#include <string>

class Wind {
public:
    explicit Wind(int speed) : speed_(speed) {}
    int value() const { return speed_; }
    int limit() const { return 60; }

private:
    int speed_ = 0;
};

class Load {
public:
    explicit Load(int guests) : guests_(guests) {}
    int value() const { return guests_; }
    int limit() const { return 8; }

private:
    int guests_ = 0;
};

template <typename T>
concept HasLimit = requires(const T& x) {
    x.value();
    x.limit();
};

template <HasLimit T>
std::string judge(const T& thing) {
    return thing.value() > thing.limit() ? "too high" : "ok";
}

int main() {
    std::string kind = "";
    int value = 0;
    while (std::cin >> kind >> value) {
        std::cout << kind << " " << value << ": ";
        if (kind == "wind") {
            std::cout << judge(Wind(value)) << "\n";
        } else {
            std::cout << judge(Load(value)) << "\n";
        }
    }
    return 0;
}
