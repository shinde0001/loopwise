#include <chrono>
#include <iostream>

using namespace std::chrono_literals;

bool too_quiet(std::chrono::seconds quiet, std::chrono::seconds limit) {
    return quiet > limit;
}

int main() {
    std::chrono::seconds quiet = 90s;
    std::chrono::minutes limit = 5min;
    std::cout << "quiet for " << quiet.count() << " s\n";
    std::cout << "limit is " << std::chrono::seconds(limit).count() << " s\n";
    std::cout << "too quiet: " << too_quiet(quiet, limit) << "\n";
    quiet += 4min;
    auto whole_minutes = std::chrono::duration_cast<std::chrono::minutes>(quiet);
    std::cout << "now " << whole_minutes.count() << " min, too quiet: " << too_quiet(quiet, limit) << "\n";
    return 0;
}
