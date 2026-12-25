#include <iostream>
#include <stdexcept>

class Report {
public:
    ~Report() {
        throw std::runtime_error("cannot save the report");
    }
};

int main() {
    try {
        Report r;
    } catch (const std::exception& e) {
        std::cout << "Caught: " << e.what() << "\n";
    }
    return 0;
}
