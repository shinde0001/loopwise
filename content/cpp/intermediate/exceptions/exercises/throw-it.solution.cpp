#include <iostream>
#include <stdexcept>

int read_degrees(int raw) {
    if (raw < -60 || raw > 50) {
        throw std::runtime_error("impossible temperature");
    }
    return raw;
}

int main() {
    int raw = 0;
    while (std::cin >> raw) {
        try {
            int degrees = read_degrees(raw);
            std::cout << degrees << " degrees\n";
        } catch (const std::runtime_error& e) {
            std::cout << "Error: " << e.what() << "\n";
        }
    }
    return 0;
}
