#include <iostream>

enum class Mode { stopped, slow, normal, rescue };

int main() {
    Mode m = Mode::rescue;
    switch (m) {
        case Mode::stopped: std::cout << "Stopped\n"; break;
        case Mode::slow: std::cout << "Slow\n"; break;
        case Mode::normal: std::cout << "Normal\n"; break;
    }
    return 0;
}
