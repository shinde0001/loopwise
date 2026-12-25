#include <iostream>

class Metres {
public:
    explicit Metres(int value) : value_(value) {}
    int value() const { return value_; }
    bool operator==(const Metres&) const = default;

private:
    int value_ = 0;
};

class Seconds {
public:
    explicit Seconds(int value) : value_(value) {}
    int value() const { return value_; }
    bool operator==(const Seconds&) const = default;

private:
    int value_ = 0;
};

int speed(Metres way, Seconds time) {
    return way.value() / time.value();
}

int main() {
    Metres way(1200);
    Seconds time(150);
    std::cout << "Speed: " << speed(way, time) << " m/s\n";
    std::cout << (way == Metres(1200) ? "same way" : "other way") << "\n";
    return 0;
}
