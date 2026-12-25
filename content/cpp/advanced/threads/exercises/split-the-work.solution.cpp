#include <iostream>
#include <thread>
#include <vector>

struct Part {
    long first = 0;
    long last = 0;
    long sum = 0;
};

int main() {
    long n = 0;
    int count = 0;
    std::cin >> n >> count;
    if (count < 1 || count > 8) {
        std::cout << "Wrong count\n";
        return 0;
    }
    std::vector<Part> parts(count);
    long next = 1;
    for (int k = 0; k < count; k++) {
        long size = n / count + (k < n % count ? 1 : 0);
        parts[k].first = next;
        parts[k].last = next + size - 1;
        next += size;
    }
    std::vector<std::thread> workers;
    for (Part& p : parts) {
        workers.push_back(std::thread([&p] {
            for (long i = p.first; i <= p.last; i++) {
                p.sum += i;
            }
        }));
    }
    for (std::thread& t : workers) {
        t.join();
    }
    long total = 0;
    for (int k = 0; k < count; k++) {
        const Part& p = parts[k];
        if (p.last < p.first) {
            std::cout << "Part " << k + 1 << ": empty\n";
        } else {
            std::cout << "Part " << k + 1 << ": " << p.first << " to " << p.last << ", sum " << p.sum << "\n";
        }
        total += p.sum;
    }
    std::cout << "Total: " << total << "\n";
    return 0;
}
