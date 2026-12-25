#include <iostream>
#include <vector>

int main() {
    std::vector<int> bookings;
    for (int i = 1; i <= 1000000; ++i) {
        bookings.push_back(i);
    }
    int wanted = 1000000;
    int looks = 0;
    for (int b : bookings) {
        ++looks;
        if (b == wanted) {
            break;
        }
    }
    std::cout << "Found after " << looks << " looks\n";
    return 0;
}
