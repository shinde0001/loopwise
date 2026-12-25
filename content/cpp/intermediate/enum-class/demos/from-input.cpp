#include <iostream>

enum class Mode { stopped, slow, normal };

bool to_mode(int number, Mode& m) {
    if (number < 0 || number > 2) {
        return false;
    }
    m = static_cast<Mode>(number);
    return true;
}

int main() {
    Mode m = Mode::stopped;
    for (int n : {1, 7}) {
        if (to_mode(n, m)) {
            std::cout << n << " is a mode\n";
        } else {
            std::cout << n << " is not a mode\n";
        }
    }
    return 0;
}
