#include <iostream>
#include <string>

template <typename T>
concept Numbered = requires(const T& x) {
    x.number();
};

template <Numbered T>
std::string label(const T& vehicle) {
    return "No. " + std::to_string(vehicle.number());
}

int main() {
    std::cout << label(4) << "\n";
    return 0;
}
