#include <functional>
#include <future>
#include <iostream>
#include <vector>

long sum_part(const std::vector<int>& v, std::size_t from, std::size_t to) {
    long sum = 0;
    for (std::size_t i = from; i < to; i++) {
        sum += v[i];
    }
    return sum;
}

int main() {
    std::vector<int> passengers(1000000, 3);
    std::size_t half = passengers.size() / 2;
    std::future<long> first = std::async(std::launch::async, sum_part, std::cref(passengers), 0, half);
    long second = sum_part(passengers, half, passengers.size());
    std::cout << "Passengers: " << first.get() + second << "\n";
    return 0;
}
