#include <iostream>

class Metres {
public:
    explicit Metres(int value) : value_(value) {}
    int value() const { return value_; }

private:
    int value_ = 0;
};

Metres operator+(Metres a, Metres b) {
    return Metres(a.value() + b.value());
}

int main() {
    Metres first(800);
    Metres second(450);
    Metres whole = first + second;
    std::cout << "Whole way: " << whole.value() << " m\n";
    return 0;
}
