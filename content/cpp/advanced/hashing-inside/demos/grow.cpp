#include <iostream>
#include <vector>

int main() {
    std::vector<int> bookings = {1003, 2017, 3001, 4012, 5019, 6008, 7011, 8003, 9006};
    for (std::size_t count : {8, 16}) {
        std::vector<std::vector<int>> buckets(count);
        for (int b : bookings) {
            buckets[b % count].push_back(b);
        }
        std::size_t longest = 0;
        for (const auto& bucket : buckets) {
            if (bucket.size() > longest) {
                longest = bucket.size();
            }
        }
        std::cout << count << " buckets: load " << static_cast<double>(bookings.size()) / count;
        std::cout << ", longest bucket " << longest << ", 1003 in bucket " << 1003 % count << "\n";
    }
    return 0;
}
