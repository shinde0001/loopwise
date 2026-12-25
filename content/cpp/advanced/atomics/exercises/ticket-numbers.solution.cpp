#include <algorithm>
#include <atomic>
#include <functional>
#include <iostream>
#include <thread>
#include <vector>

std::atomic<int> next_number{1};

void gate(int tickets, std::vector<int>& mine) {
    for (int i = 0; i < tickets; i++) {
        mine.push_back(next_number.fetch_add(1));
    }
}

int main() {
    std::vector<int> wanted;
    int n = 0;
    while (std::cin >> n && wanted.size() < 10) {
        wanted.push_back(n);
    }
    std::vector<std::vector<int>> numbers(wanted.size());
    std::vector<std::thread> gates;
    for (std::size_t g = 0; g < wanted.size(); g++) {
        gates.push_back(std::thread(gate, wanted[g], std::ref(numbers[g])));
    }
    for (std::thread& t : gates) {
        t.join();
    }
    std::vector<int> all;
    for (const std::vector<int>& mine : numbers) {
        all.insert(all.end(), mine.begin(), mine.end());
    }
    std::sort(all.begin(), all.end());
    bool each_once = true;
    for (std::size_t i = 0; i < all.size(); i++) {
        if (all[i] != static_cast<int>(i) + 1) {
            each_once = false;
        }
    }
    if (all.empty()) {
        std::cout << "No tickets\n";
    } else if (each_once) {
        std::cout << "Numbers 1 to " << all.size() << ", each once\n";
    } else {
        std::cout << "Wrong numbers\n";
    }
    return 0;
}
