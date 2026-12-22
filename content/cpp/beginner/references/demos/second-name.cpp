#include <iostream>

int main() {
    int guests = 12;
    int& people = guests;
    people = people + 3;
    std::cout << guests << "\n";
    guests = 0;
    std::cout << people << "\n";
    return 0;
}
