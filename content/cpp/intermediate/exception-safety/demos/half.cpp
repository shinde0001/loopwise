#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

class Night {
public:
    void add(const std::string& text) {
        count_++;
        int wind = std::stoi(text);
        winds_.push_back(wind);
    }
    int count() const { return count_; }
    int values() const { return static_cast<int>(winds_.size()); }

private:
    int count_ = 0;
    std::vector<int> winds_;
};

int main() {
    Night night;
    for (std::string text : {"35", "storm", "40"}) {
        try {
            night.add(text);
        } catch (const std::exception& e) {
            std::cout << "Skipped: " << text << "\n";
        }
    }
    std::cout << "Count " << night.count() << ", values " << night.values() << "\n";
    return 0;
}
