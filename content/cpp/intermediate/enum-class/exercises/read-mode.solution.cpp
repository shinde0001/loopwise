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

bool read_mode(const std::string& word, Mode& m) {
    if (word == "stopped") {
        m = Mode::stopped;
    } else if (word == "slow") {
        m = Mode::slow;
    } else if (word == "normal") {
        m = Mode::normal;
    } else {
        return false;
    }
    return true;
}

int main() {
    std::string word;
    while (std::cin >> word) {
        Mode m = Mode::stopped;
        if (read_mode(word, m)) {
            std::cout << word << ": " << max_speed(m) << " m/s\n";
        } else {
            std::cout << word << ": not a mode\n";
        }
    }
    return 0;
}
