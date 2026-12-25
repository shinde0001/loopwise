#include <chrono>
#include <iostream>
#include <string>

bool too_quiet(std::chrono::seconds quiet, std::chrono::seconds limit) {
    return quiet > limit;
}

int main() {
    int limit_minutes = 0;
    std::cin >> limit_minutes;
    std::chrono::minutes limit(limit_minutes);
    std::string station;
    int seconds = 0;
    while (std::cin >> station >> seconds) {
        std::chrono::seconds quiet(seconds);
        if (too_quiet(quiet, limit)) {
            auto minutes = std::chrono::duration_cast<std::chrono::minutes>(quiet);
            std::cout << station << ": quiet for " << minutes.count() << " min\n";
        } else {
            std::cout << station << ": ok\n";
        }
    }
    return 0;
}
