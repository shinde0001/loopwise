#include <iostream>

int main() {
    bool staff = true;
    bool ticket = false;
    bool open = false;

    std::cout << (staff || (ticket && open)) << "\n";
    std::cout << ((staff || ticket) && open) << "\n";

    return 0;
}
