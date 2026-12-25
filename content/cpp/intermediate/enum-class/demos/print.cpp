#include <iostream>

enum class Mode { stopped, slow, normal };

int main() {
    Mode m = Mode::slow;
    std::cout << m << "\n";
    return 0;
}
