#include <iostream>
#include <vector>

int main() {
    std::vector<int> guests = {12};
    int* p = &guests[0];
    guests.push_back(5);
    std::cout << *p << "\n";
    return 0;
}
