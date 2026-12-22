#include <iostream>
#include <utility>

int main() {
    int valley = 0;
    int summit = 0;
    int more = 0;
    std::cin >> valley >> summit >> more;

    // 1. The cabins change places.  2. More guests get in, at the valley.
    std::cout << "Valley: " << valley << "\n";
    std::cout << "Summit: " << summit << "\n";
    return 0;
}
