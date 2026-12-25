#include <iostream>
#include <stdexcept>

int read_degrees(int raw) {
    if (raw < -60 || raw > 50) {
        throw std::runtime_error("impossible temperature");
    }
    return raw;
}

int main() {
    try {
        std::cout << read_degrees(-12) << " degrees\n";
        std::cout << read_degrees(300) << " degrees\n";
    } catch (const std::runtime_error& e) {
        std::cout << "Error: " << e.what() << "\n";
    }
    std::cout << "Done\n";
    return 0;
}
