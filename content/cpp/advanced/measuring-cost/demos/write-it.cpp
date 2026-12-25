#include <iostream>
#include <vector>

int main() {
    std::vector<int> bookings;
    for (int i = 1; i <= 1000; ++i) {
        bookings.push_back(i * 10);
    }
    int wanted = 4570;
    int low = 0;
    int high = static_cast<int>(bookings.size()) - 1;
    int looks = 0;
    int place = -1;
    while (low <= high) {
        int middle = low + (high - low) / 2;
        ++looks;
        if (bookings[middle] == wanted) {
            place = middle;
            break;
        }
        if (bookings[middle] < wanted) {
            low = middle + 1;
        } else {
            high = middle - 1;
        }
    }
    std::cout << "Place " << place << " after " << looks << " looks\n";
    return 0;
}
