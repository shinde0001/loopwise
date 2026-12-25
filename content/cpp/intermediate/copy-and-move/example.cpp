#include <iostream>
#include <string>
#include <utility>
#include <vector>

class Log {
public:
    explicit Log(std::string name) : name_(name) {}
    void add(int wind) { winds_.push_back(wind); }
    std::size_t size() const { return winds_.size(); }

private:
    std::string name_;
    std::vector<int> winds_;
};

int main() {
    Log night("night");
    night.add(40);
    night.add(55);
    Log copy = night;
    copy.add(60);
    std::cout << "night: " << night.size() << ", copy: " << copy.size() << "\n";
    Log archive = std::move(night);
    std::cout << "archive: " << archive.size() << ", night: " << night.size() << "\n";
    return 0;
}
