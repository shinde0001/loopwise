#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> guests = {7, 2, 8, 2, 5};

    // Sort the vector here.

    for (int g : guests) { std::cout << g << " "; }
    std::cout << "\n";
    return 0;
}
