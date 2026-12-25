#include <chrono>
#include <iostream>
#include <vector>

using Clock = std::chrono::steady_clock;

int main() {
    const std::size_t size = 1500;
    std::vector<int> grid(size * size, 1);
    long long sum = 0;

    Clock::time_point start = Clock::now();
    for (std::size_t row = 0; row < size; row++) {
        for (std::size_t col = 0; col < size; col++) {
            sum += grid[row * size + col];
        }
    }
    Clock::time_point middle = Clock::now();
    for (std::size_t col = 0; col < size; col++) {
        for (std::size_t row = 0; row < size; row++) {
            sum += grid[row * size + col];
        }
    }
    Clock::time_point stop = Clock::now();

    auto ms = [](Clock::duration d) { return std::chrono::duration_cast<std::chrono::milliseconds>(d).count(); };
    std::cout << "by rows:    " << ms(middle - start) << " ms\n";
    std::cout << "by columns: " << ms(stop - middle) << " ms\n";
    std::cout << "checksum: " << sum << "\n";
    return 0;
}
