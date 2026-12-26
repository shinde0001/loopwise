trait Clock {
    fn now(&self) -> u32;
}

struct FakeClock {
    minute: u32,
}

impl Clock for FakeClock {
    fn now(&self) -> u32 {
        self.minute
    }
}

fn minutes_late(clock: &dyn Clock, scheduled: u32) -> u32 {
    clock.now().saturating_sub(scheduled)
}

fn main() {
    let on_time = FakeClock { minute: 540 };
    let late = FakeClock { minute: 555 };
    assert_eq!(minutes_late(&on_time, 540), 0);
    assert_eq!(minutes_late(&late, 540), 15);
    assert_eq!(minutes_late(&on_time, 600), 0);
    println!("late: three checks passed");
}
