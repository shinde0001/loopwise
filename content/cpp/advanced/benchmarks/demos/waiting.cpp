#include <chrono>
#include <iostream>
#include <thread>

using Clock = std::chrono::steady_clock;

int main() {
    Clock::time_point start = Clock::now();
    std::this_thread::sleep_for(std::chrono::milliseconds(50));
    Clock::time_point stop = Clock::now();
    // The processor did nothing, and still the clock went on.
    std::cout << "at least 50 ms passed: " << (stop - start >= std::chrono::milliseconds(50) ? "yes" : "no") << "\n";
    return 0;
}
