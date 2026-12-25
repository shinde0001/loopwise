#include <iostream>
#include <string>

class Station {
public:
    explicit Station(const std::string& name) : name_(name) {}

    const std::string& name() const {
        return name_;
    }

private:
    std::string name_;
};

int main() {
    const Station top("Northern Peak");
    std::cout << top.name() << " has " << top.name().size() << " letters and spaces\n";
    return 0;
}
