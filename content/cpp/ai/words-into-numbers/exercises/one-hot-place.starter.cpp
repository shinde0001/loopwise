#include <iostream>
#include <string>

// The user types the name of a start station: valley, middle or summit.
// Print the three numbers of its one-hot form, in this order: valley, middle, summit,
// for example "0 0 1" for summit. For any other name, print "unknown place".
int main() {
    std::string name;
    std::cin >> name;
    std::cout << "0 0 0\n";
    return 0;
}
