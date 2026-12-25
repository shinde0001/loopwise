#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

class Night {
public:
    void add_all(const std::vector<std::string>& texts) {
        for (const std::string& text : texts) {
            winds_.push_back(std::stoi(text));
        }
    }
    int count() const { return static_cast<int>(winds_.size()); }

private:
    std::vector<int> winds_;
};

int main() {
    Night night;
    try {
        night.add_all({"35", "40", "storm", "38"});
    } catch (const std::exception& e) {
        std::cout << "The batch was refused\n";
    }
    std::cout << night.count() << " values\n";
    return 0;
}
