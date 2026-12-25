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
    std::cout << "Total: 0\n";
    return 0;
}
