#include <iostream>
#include <map>
#include <optional>
#include <string>

std::optional<std::string> sensor_name(const std::map<int, std::string>& sensors, int id) {
    auto it = sensors.find(id);
    if (it == sensors.end()) {
        return std::nullopt;
    }
    return it->second;
}

int main() {
    std::map<int, std::string> sensors = {{1, "summit wind"}, {2, "valley thermometer"}};
    for (int id : {2, 7}) {
        std::optional<std::string> name = sensor_name(sensors, id);
        std::cout << id << ": " << name.value_or("unknown sensor") << "\n";
    }
    return 0;
}
