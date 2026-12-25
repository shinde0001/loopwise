#include <iostream>
#include <string>

template <typename T>
concept Numbered = requires(const T& x) {
    x.number();
};

class Cabin {
public:
    explicit Cabin(int number) : number_(number) {}
    int number() const { return number_; }

private:
    int number_ = 0;
};

template <Numbered T>
std::string label(const T& vehicle) {
    return "No. " + std::to_string(vehicle.number());
}

int main() {
    Cabin c(4);
    std::cout << label(c) << "\n";
    return 0;
}
