#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> buckets(8);
    for (int booking : {1003, 2017, 3001, 4012, 5019, 6008}) {
        buckets[booking % 8].push_back(booking);
    }
    int wanted = 5019;
    const std::vector<int>& bucket = buckets[wanted % 8];
    int looks = 0;
    bool found = false;
    for (int b : bucket) {
        ++looks;
        if (b == wanted) {
            found = true;
            break;
        }
    }
    std::cout << "Bucket " << wanted % 8 << " holds " << bucket.size() << " bookings\n";
    std::cout << "Found: " << (found ? "yes" : "no") << " after " << looks << " looks\n";
    return 0;
}
