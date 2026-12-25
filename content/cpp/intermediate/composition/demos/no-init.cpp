#include <iostream>

class Heater {
public:
    explicit Heater(int max_degrees) : max_degrees_(max_degrees) {}
    int max() const { return max_degrees_; }

private:
    int max_degrees_ = 0;
};

class Cabin {
public:
    explicit Cabin(int number) : number_(number) {}
    int max_heat() const { return heater_.max(); }

private:
    int number_ = 0;
    Heater heater_;
};

int main() {
    Cabin c(4);
    std::cout << c.max_heat() << "\n";
    return 0;
}
