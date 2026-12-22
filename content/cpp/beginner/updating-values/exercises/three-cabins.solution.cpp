#include <iostream>
#include <utility>

int main() {
    int first = 0;
    int second = 0;
    int third = 0;
    std::cin >> first >> second >> third;

    int spare = third;
    third = second;
    second = first;
    first = spare;
    std::cout << first << " " << second << " " << third << "\n";
    return 0;
}
