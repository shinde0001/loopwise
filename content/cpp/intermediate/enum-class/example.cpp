#include <iostream>
#include <string>

enum class Mode { stopped, slow, normal };

std::string name_of(Mode m) {
    switch (m) {
        case Mode::stopped: return "stopped";
        case Mode::slow: return "slow";
        case Mode::normal: return "normal";
    }
    return "unknown";
}

int max_speed(Mode m) {
    if (m == Mode::slow) {
        return 4;
    }
    if (m == Mode::normal) {
        return 8;
    }
    return 0;
}

int main() {
    Mode now = Mode::slow;
    std::cout << name_of(now) << ": " << max_speed(now) << " m/s\n";
    now = Mode::normal;
    std::cout << name_of(now) << ": " << max_speed(now) << " m/s\n";
    return 0;
}
