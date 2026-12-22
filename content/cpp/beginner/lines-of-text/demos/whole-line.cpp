#include <iostream>
#include <string>

int main() {
    std::string remark = "";
    std::cout << "Any remarks? ";
    std::getline(std::cin, remark);
    std::cout << "Remark: " << remark << "\n";
    std::cout << remark.size() << " characters\n";
    return 0;
}
