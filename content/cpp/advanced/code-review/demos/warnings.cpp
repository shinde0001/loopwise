#include <iostream>
#include <vector>

int main() {
    std::vector<int> seats = {4, 2, 6};
    int total = 0;
    for (int i = 0; i < seats.size(); i++) {
        total += seats[i];
    }
    int unused = 7;
    std::cout << "total: " << total << "\n";
    return 0;
}
