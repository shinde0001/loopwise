#include <iostream>
#include <string>

class Station {
public:
    Station(const std::string& name, int height) : name_(name), height_(height) {}

    const std::string& name() const {
        return name_;
    }
    int height() const {
        return height_;
    }

private:
    std::string name_;
    int height_ = 0;
};

int main() {
    std::string name;
    int height = 0;
    while (std::cin >> name >> height) {
        Station s(name, height);
        std::cout << s << "\n";
    }
    return 0;
}
