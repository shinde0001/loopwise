#include <iostream>

int main() {
    int inside = 0;
    int in = 0;
    int out = 0;
    std::cin >> inside >> in >> out;

    inside -= out;
    inside += in;
    std::cout << "Inside: " << inside << "\n";
    return 0;
}
