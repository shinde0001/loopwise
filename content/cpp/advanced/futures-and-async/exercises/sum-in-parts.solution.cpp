#include <future>
#include <iostream>
#include <vector>

long sum_part(std::vector<int> part) {
    long sum = 0;
    for (int x : part) {
        sum += x;
    }
    return sum;
}

int main() {
    int count = 0;
    std::cin >> count;
    std::vector<int> values;
    int x = 0;
    while (std::cin >> x) {
        values.push_back(x);
    }
    if (count < 1 || count > 8) {
        std::cout << "Wrong count\n";
        return 0;
    }
    std::vector<std::future<long>> futures;
    std::size_t n = values.size(), parts = static_cast<std::size_t>(count);
    std::size_t next = 0;
    for (std::size_t k = 0; k < parts; k++) {
        std::size_t size = n / parts + (k < n % parts ? 1 : 0);
        std::vector<int> part(values.begin() + next, values.begin() + next + size);
        next += size;
        futures.push_back(std::async(std::launch::async, sum_part, part));
    }
    long total = 0;
    for (std::size_t k = 0; k < parts; k++) {
        long sum = futures[k].get();
        std::cout << "Part " << k + 1 << ": " << sum << "\n";
        total += sum;
    }
    std::cout << "Total: " << total << "\n";
    return 0;
}
