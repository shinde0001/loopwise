#include <iostream>
#include <string>

enum class Mode { stopped, slow, normal };

int max_speed(Mode m) {
    switch (m) {
        case Mode::stopped: return 0;
        case Mode::slow: return 4;
        case Mode::normal: return 8;
    }
    return 0;
}

int main() {
    std::string word;
    while (std::cin >> word) {
        std::cout << word << "\n";
    }
    return 0;
}
