#include <iostream>
#include <string>

enum class Mode { stopped, slow, normal };

std::string name_of(Mode m) {
    return "?";
}

int main() {
    int n = 0;
    while (std::cin >> n) {
        if (n >= 0 && n <= 2) {
            std::cout << name_of(static_cast<Mode>(n)) << "\n";
        }
    }
    return 0;
}
