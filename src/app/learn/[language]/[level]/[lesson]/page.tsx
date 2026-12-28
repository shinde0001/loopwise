import { evaluate } from "@mdx-js/mdx";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import type { ComponentProps, ReactElement } from "react";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { CodeView } from "@/components/CodeView";
import type { LessonView } from "@/components/lesson/context";
import { Exercise } from "@/components/lesson/Exercise";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";
import { LoopLab, LoopMap, Parts, Runaway } from "@/components/lesson/loops";
import { CounterLab, DivisionLab, MixLab, NoteDispenser, WhoGoesFirst } from "@/components/lesson/calculating";
import { NextSignPy, RoundLabPy, SwapLabPy, VanLabPy } from "@/components/lesson/pycalculating";
import { BracketLabCpp, CastLabCpp, PlatformLabCpp, RoundLabCpp, StepLabCpp } from "@/components/lesson/cppcalculating";
import { AskLabCpp, SwitchBoardLabCpp, GateLabCpp, JumpLabCpp, StreamLabCpp } from "@/components/lesson/cppdeciding";
import { CallLab, RowLab, SearchRace, TableLab } from "@/components/lesson/collecting";
import { CompareLab, GuardLab, ShortIfLab, SwitchLab, TruthTable, WithdrawalDesk } from "@/components/lesson/deciding";
import { LetterBits, MessageParts, NewlineLab, Orders, Pipeline, TinyComputer } from "@/components/lesson/start";
import { ByteCounter, FeeChange, MemoryLab, NameCheck, StoreLab } from "@/components/lesson/storing";
import { BugHunt, GateGame, GridLab, RoundLab, TraceTable, TwoLoops } from "@/components/lesson/repeating";
import { CallTrip, CopyLab, ReachLab, ReadDown, ReturnLab, TowerLab } from "@/components/lesson/functions";
import { FormatLab, LeftoverLab, QueueLab, Talk } from "@/components/lesson/talking";
import { EndMarkLab, OverflowLab, PointerMap } from "@/components/lesson/texting";
import { ChainLab, ConstLab, PointerWalk, SortLab } from "@/components/lesson/pointing";
import { GrowLab, HeapLab } from "@/components/lesson/allocating";
import { LayoutLab, ParamLab, StructCopyLab, SwitchCoverLab } from "@/components/lesson/typing";
import { BuildLab, MacroLab } from "@/components/lesson/preprocessing";
import { FailLab, FgetsLab, RecordLab, SplitLab } from "@/components/lesson/filing";
import { IncludeLab, LinkLab, MakeLab } from "@/components/lesson/modules";
import { BitsLab, EndianLab, OperatorLab, StatusLab } from "@/components/lesson/bitting";
import { DeleteLab, NodeWalk, RingLab } from "@/components/lesson/linking";
import { ArenaLab, CacheLab, StackLab, UbLab } from "@/components/lesson/inside";
import { FrameLab, ServeLab, SocketLab } from "@/components/lesson/networking";
import { DebuggerDesk, ReportReader, ShrinkLab } from "@/components/lesson/debugging";
import { DoubleLab, HashLab, HeapDesk, MergeLab, TreeLab } from "@/components/lesson/structuring";
import { BugCatcher, CheckLab, ClockLab } from "@/components/lesson/testing";
import { GitLab, WarnLab } from "@/components/lesson/teamwork";
import { InjectionLab, QueryLab, TransferLab } from "@/components/lesson/databasing";
import { ChunkLab, ForkLab, RaceLab, WaitLab } from "@/components/lesson/running";
import { CleanupLab, CouplingLab, HideLab } from "@/components/lesson/designing";
import { BenchLab, HotSpotLab, OptLab } from "@/components/lesson/speeding";
import { CleanLabCai, CodeLabCai, CollectLabCai, LeakLabCai, RowLabCai, ScaleLabCai, SplitLabCai } from "@/components/lesson/caidata";
import { BallLabCai, BatchLabCai, KnobLabCai, LineLabCai } from "@/components/lesson/caitrain";
import { BallLabAi, BatchLabAi, KnobLabAi, LineLabAi } from "@/components/lesson/pyaitrain";
import { ArrayLabAi, CsvLabAi, HistLabAi, TableLabAi } from "@/components/lesson/pyaidata";
import { CurveLabDeep, FilterLabDeep, OutlineLabDeep, PixelLabDeep, ShapeLabDeep, SlideLabDeep, TrustLabDeep } from "@/components/lesson/pydsee";
import { ArrowLabDeep, ThresholdLabDeep, PromptLabDeep, CostLabDeep, RetryLabDeep } from "@/components/lesson/pydeepsearch";
import { AskLabPy, BranchLabPy, GateLabPy, RuleLabPy } from "@/components/lesson/pydeciding";
import { CharLabCpp, DeduceCpp, FitLabCpp, JoinLabCpp, NumberLabCpp } from "@/components/lesson/cppvalues";
import { ConvertLabPy, JoinLabPy, LabelLabPy, NameLabPy, NumberLabPy } from "@/components/lesson/pyvalues";
import { PositionLabPy, ShareLabPy, SkipLabPy, SliceLabPy, SortKeyLabPy, TwinRowsLabPy, WorkshopLabPy } from "@/components/lesson/pylists";
import { CartLab, QuoteLab, RepairDesk, TwoPassLab } from "@/components/lesson/pybegin";
import { ErrorReaderSh, RelaySh, ScriptLabSh, WordsSh } from "@/components/lesson/shbegin";
import { BuildDeskCpp, LookupLabCpp, ModeLabCpp, PlacesLabCpp } from "@/components/lesson/cppifiles";
import { CategoryLabCpp, ChronoLabCpp, ConstLabCpp, DeleterLabCpp, FiveLabCpp, MoveOnlyLabCpp, PipeLabCpp, VariantLabCpp, ViewLabCpp, WatchLabCpp } from "@/components/lesson/cppaowner";
import { CatchLabCpp, FileReadLabCpp, FileWriteLabCpp, MaybeLabCpp, ParseLabCpp, RollbackLabCpp } from "@/components/lesson/cppierrors";
import { ConceptLabCpp, MutantLabCpp, RecentLabCpp, SanitizerLabCpp, ShrinkLabCpp, StencilLabCpp } from "@/components/lesson/cppilasting";
import { CopyLabCpp, GuardLabCpp, HeapLabCpp, LifetimeLabCpp, OwnerLabCpp, SharedLabCpp } from "@/components/lesson/cppilifetime";
import { AlgorithmLabCpp, CaptureLabCpp, ContainerLabCpp, IteratorLabCpp, LedgerLabCpp } from "@/components/lesson/cppicontainers";
import { BondLabCpp, ContractLabCpp, DispatchLabCpp, TouchLabCpp } from "@/components/lesson/cppiinherit";
import { AccessLabCpp, MakeLabCpp, OperatorLabCpp, PromiseLabCpp, RuleLabCpp } from "@/components/lesson/cppiclasses";
import { CallRouteCpp, OverloadLabCpp, ReferenceLabCpp, ReturnLabCpp, ScopeLabCpp } from "@/components/lesson/cppfunctions";
import { ArgumentLabPy, CallWalkPy, NameFinderPy, ReturnLabPy } from "@/components/lesson/pyfunctions";
import { CleanLabPy, CountLabPy, DictLabPy, FilterLabPy, SetLabPy, SplitLabPy } from "@/components/lesson/pylookup";
import { CatchLabPy, PlaceLabPy, SignalLabPy, WayOutPy } from "@/components/lesson/pyierrors";
import { CsvLabPy, JsonTripPy, ReadLabPy, SaveLabPy, WhereLabPy } from "@/components/lesson/pyifiles";
import { ArgvLabPy, DateReadLabPy, EnvLabPy, GuardLabPy, ImportLabPy, ImportWalkPy, MiddleLabPy, VersionLabPy } from "@/components/lesson/pyimodules";
import { BuildLabCpp, CabinLabCpp, ErrorDeskCpp, PartsLabCpp } from "@/components/lesson/cppbegin";
import { PartsLabRs } from "@/components/lesson/rsbegin";
import { AsLabRs, CharTestLabRs, DivideLabRs, ErrorLabRs, EvalLabRs, FormatLabRs, LimitLabRs, LineLabRs, MixLabRs, MutLabRs, NamesLabRs, OrderLabRs, ParseLabRs, RouteLabRs, ShadowLabRs, StagesLabRs } from "@/components/lesson/rsvalues";
import { BreakLabRs, ChainLabRs, CompareLabRs, GridLabRs, IfValueLabRs, LogicLabRs, MatchLabRs, RangeLabRs, StepLabRs } from "@/components/lesson/rsdeciding";
import { BorrowLabRs, CallsLabRs, IndexLabRs, LoopLabRs, MapLabRs, MutBorrowLabRs, OwnerLabRs, ScopeLabRs, TextLabRs } from "@/components/lesson/rsowning";
import { DeriveLabRsi, ErrorLabRsi, JudgeLabRsi, NewLabRsi, ParseLabRsi, PatternLabRsi, QuestionLabRsi, SelfLabRsi, StatusLabRsi, ToolLabRsi } from "@/components/lesson/rsitypes";
import { BorrowTimeLabRsi, CaptureLabRsi, ConsumeLabRsi, DepartLabRsi, LifetimeLabRsi, NextLabRsi, PipeLabRsi, ViewLabRsi } from "@/components/lesson/rsiiter";
import { AssertLabRsi, FileReadLabRsi, FileWriteLabRsi, PathLabRsi, RecordLabRsi, VersionLabRsi } from "@/components/lesson/rsifiles";
import { BoundLabRsi, DispatchLabRsi, GroupLabRsi, ImplLabRsi, MonoLabRsi, OrderLabRsi, QueueLabRsi, SetLabRsi, SliceLabRsi, SortLabRsi } from "@/components/lesson/rsitraits";
import { BuilderLabRsa, ErrorLabRsa, StateLabRsa, TestLabRsa } from "@/components/lesson/rsadesign";
import { AttendLabCai, BlockLabCai, DrawLabCai, FitLabCai, FixedLabCai, LoopLabCai } from "@/components/lesson/caismall";
import { IncludeLabCpp } from "@/components/lesson/cppilibs";
import { AccuracyLabCai, ConfusionLabCai, FoldLabCai, MissLabCai, NeighbourLabCai, ThresholdLabCai } from "@/components/lesson/caitest";
import { AppLabCai, DriftLabCai, GroupLabCai, SaveLabCai, SlipLabCai, TuneLabCai } from "@/components/lesson/caiafter";
import { BfsLabRsa, ChannelLabRsa, DijkstraLabRsa, LockLabRsa, MoveLabRsa, ScheduleLabRsa, SendLabRsa, StepsLabRsa, TableLabRsa } from "@/components/lesson/rsaconc";
import { BoxChainLabRsa, CellBorrowLabRsa, ConvertLabRsa, DropOrderLabRsa, OperatorLabRsa, RcCountLabRsa, WeakLinkLabRsa } from "@/components/lesson/rsasmart";
import { CountLabRsa, GrowLabRsa, PassLabRsa, PickLabRsa, UnsafeLabRsa, PointerLabRsa, LayoutLabRsa } from "@/components/lesson/rsaperf";
import { DoorLabCpp, LetterLabCpp, PatternLabCpp, StepSheetCpp, StopLabCpp } from "@/components/lesson/cpprepeating";
import { HalveLabPy, HintLabPy, MutantLabPy, RefactorLabPy } from "@/components/lesson/pyilasting";
import { DoorLabPy, HashLabPy, LayerLabPy, LookupLabPy, MemoryLabPy, PropertyLabPy, ReviewLabPy, SemverLabPy, SpeedupLabPy, TokenLabPy } from "@/components/lesson/pyalasting";
import { Code, Compare, Deeper, Finish, Interview, Note, Read, Say, Trace, Trap, Try } from "@/components/lesson/parts";
import { Ask, Check, OwnWords } from "@/components/lesson/Question";
import { GroupLabPy, IterLabPy, PipeLabPy, YieldLabPy } from "@/components/lesson/pyigenerators";
import { CommitLabPy, CursorLabPy, GroupByLabPy, JoinViewLabPy, PasteLabPy, SelectLabPy } from "@/components/lesson/pyasql";
import { CallLabPy, CoresLabPy, HandlerLabPy, HttpLabPy, LimitLabPy, LoopLabPy, RaceLabPy, RestLabPy, TimelineLabPy } from "@/components/lesson/pyaweb";
import { BisectLabPy, BucketLabPy, EndsLabPy, GrowthLabPy, HeapLabPy, PathLabPy } from "@/components/lesson/pyaspeed";
import { ArgsLabPy, LateLabPy, WithLabPy, WrapLabPy } from "@/components/lesson/pyifunctions";
import { ComprehensionLabPy, InvertLabPy, QueueLabPy, RankLabPy, StarLabPy } from "@/components/lesson/pyicollections";
import { DayLabPy, PatternLabPy, ProbeLabPy, RangeLabPy, TraceSheetPy, WhileLabPy } from "@/components/lesson/pyrepeating";
import { GapLabPy, InputLabPy, PrintLabPy } from "@/components/lesson/pytalking";
import { CaseLabSh, ChainLabSh, FileTestLabSh, SpaceLabSh } from "@/components/lesson/shdeciding";
import { CopyLabSh, RedirectLabSh, RemoveLabSh, SliceLabSh } from "@/components/lesson/shfiles";
import { GlobLabSh, LongLineSh, LsLabSh, WalkLabSh } from "@/components/lesson/shfolders";
import { GateSh, LoopLabSh, SplitLabSh } from "@/components/lesson/shrepeating";
import { ArgsLabSh, AssignLabSh, CaptureLabSh, DivideLabSh, QuoteLabSh } from "@/components/lesson/shvariables";
import { CutLabSh, FindLabSh, GrepLabSh, PipeLabSh, SortLabSh } from "@/components/lesson/shsearch";
import { CallLabSh, PermLabSh, ReturnLabSh, StopLabSh, XRayLabSh } from "@/components/lesson/shscripts";
import { GetoptsLabSh, SettingLabSh, SourceLabSh, StreamLabSh } from "@/components/lesson/shioptions";
import { AnchorLabSh, MatchLabSh, RegexLabSh, TrimLabSh } from "@/components/lesson/shipatterns";
import { BuildLabSh, ExpandLabSh, TallyLabSh } from "@/components/lesson/shiarrays";
import { CommLabSh, DiffLabSh, FingersLabSh, LinePickLabSh, ReplaceLabSh } from "@/components/lesson/shitext";
import { LevelLabSh, ReplaceFileLabSh, StrictLabSh, TrapLabSh, TwiceLabSh } from "@/components/lesson/shitrust";
import { AwkPickLabSh, GroupLabSh, RunningLabSh, WidthLabSh } from "@/components/lesson/shiawk";
import { BatchLabSh, RouteLabSh, SignalLabSh, WaitLabSh } from "@/components/lesson/shiprocesses";
import { CronLabSh, TarLabSh, TestLabSh, ToolLabSh } from "@/components/lesson/shilasting";
import { MissedLabSh, OverlapLabSh, RotateLabSh, AlertLabSh, ContextLabSh, ReportLabSh, ThresholdLabSh, PlanLabSh, SyncLabSh, RestoreLabSh } from "@/components/lesson/shanight";
import { AttackLabSh, DryRunLabSh, HalvingLabSh, HostLoopLabSh, LayersLabSh, LeakLabSh, ModeBitsLabSh, ProgramCountLabSh, ReviewLabSh, RunOrSourceLabSh, SlotLabSh, TestRunLabSh, TwoShellsLabSh } from "@/components/lesson/sharemote";
import { BoardLabCpp, InputLabCpp, LineLabCpp } from "@/components/lesson/cpptalking";
import { GridLabCpp, HeadDeskCpp, RangeForLabCpp, ToolLabCpp, VectorLabCpp } from "@/components/lesson/cppcollecting";
import { BraceLabCpp, MapLabCpp, PointerLabCpp, SortRecordsLabCpp, TextLabCpp } from "@/components/lesson/cpptypes";
import { DataSwitchesPy, FreshLabPy, ObjectLabPy, SharedLabPy, SpecialLabPy } from "@/components/lesson/pyiclasses";
import { HasOrIsPy, MethodSearchPy, PromisePy } from "@/components/lesson/pyitogether";
import { BreakLabCpp, ErrorChoiceLabCpp, FutureLabCpp, GatesLabCpp, LastSeatLabCpp, LostSaleLabCpp, PatternPickLabCpp, StrongLabCpp, WaitQueueLabCpp } from "@/components/lesson/cppathreads";
import { BucketLabCpp, FoldLabCpp, GrowthLabCpp, InstanceLabCpp, QueueLabCpp, RequireLabCpp, RouteLabCpp, TraitLabCpp, TreeLabCpp } from "@/components/lesson/cppaspeed";
import { AllOrNothingLabCpp, CacheWalkLabCpp, FramingLabCpp, NoiseLabCpp, PhoneLineLabCpp, PropertyLabCpp, ReviewLabCpp, SelectLabCpp } from "@/components/lesson/cppaworld";
import { DrawDigitLabCai, FloatLabCai, InkRuleLabCai, MatrixLabCai, NeuronLabCai, WeightGridLabCai } from "@/components/lesson/caistart";
import { ChooseLabAi, CutLabAi, ErrorLabAi, KindLabAi, RouteLabAi, VenvLabAi } from "@/components/lesson/pyaistart";
import { NeuronLabDeep, LayerLabDeep, BendLabDeep, BackLabDeep, MatmulLabDeep, CountLabDeep, LoopLabDeep, FitLabDeep } from "@/components/lesson/pydeepfirst";
import { LampLabDeep, SortLabDeep, TokenLabDeep, EmbedLabDeep, AttendLabDeep, NormLabDeep } from "@/components/lesson/pydeepwords";
import { FairLabDeep, FiveLabDeep, GateLabDeep, MonitorLabDeep, PrivacyLabDeep, SafetyLabDeep, VersionLabDeep } from "@/components/lesson/pydeepcare";
import { requireUser } from "@/lib/auth";
import { getCourse, getLesson, lessonKey, writtenLessons } from "@/lib/content/load";
import { publicExercise, publicQuestion } from "@/lib/content/public";
import { courseStates, getProgress, solvedItems } from "@/lib/mastery/progress";

type Props = { params: Promise<{ language: string; level: string; lesson: string }> };

const components = {
  LampLabDeep, SortLabDeep, TokenLabDeep, EmbedLabDeep, AttendLabDeep, NormLabDeep,
  DrawDigitLabCai, FloatLabCai, InkRuleLabCai, MatrixLabCai, NeuronLabCai, WeightGridLabCai,
  ChooseLabAi, CutLabAi, ErrorLabAi, KindLabAi, RouteLabAi, VenvLabAi,
  AttackLabSh, DryRunLabSh, HalvingLabSh, HostLoopLabSh, LayersLabSh, LeakLabSh, ModeBitsLabSh, ProgramCountLabSh, ReviewLabSh, RunOrSourceLabSh, SlotLabSh, TestRunLabSh, TwoShellsLabSh,
  CallLabPy, CoresLabPy, HandlerLabPy, HttpLabPy, LimitLabPy, LoopLabPy, RaceLabPy, RestLabPy, TimelineLabPy,
  AllOrNothingLabCpp, CacheWalkLabCpp, FramingLabCpp, NoiseLabCpp, PhoneLineLabCpp, PropertyLabCpp, ReviewLabCpp, SelectLabCpp,
  BucketLabCpp, FoldLabCpp, GrowthLabCpp, InstanceLabCpp, QueueLabCpp, RequireLabCpp, RouteLabCpp, TraitLabCpp, TreeLabCpp,
  BreakLabCpp, ErrorChoiceLabCpp, FutureLabCpp, GatesLabCpp, LastSeatLabCpp, LostSaleLabCpp, PatternPickLabCpp, StrongLabCpp, WaitQueueLabCpp,
  CronLabSh, TarLabSh, TestLabSh, ToolLabSh,
  MissedLabSh, OverlapLabSh, RotateLabSh, AlertLabSh, ContextLabSh, ReportLabSh, ThresholdLabSh, PlanLabSh, SyncLabSh, RestoreLabSh,
  CommLabSh, DiffLabSh, FingersLabSh, LinePickLabSh, ReplaceLabSh,
  DataSwitchesPy, FreshLabPy, ObjectLabPy, SharedLabPy, SpecialLabPy,
  HasOrIsPy, MethodSearchPy, PromisePy,
  ComprehensionLabPy, InvertLabPy, QueueLabPy, RankLabPy, StarLabPy,
  GroupLabPy, IterLabPy, PipeLabPy, YieldLabPy,
  CommitLabPy, CursorLabPy, GroupByLabPy, JoinViewLabPy, PasteLabPy, SelectLabPy,
  BisectLabPy, BucketLabPy, EndsLabPy, GrowthLabPy, HeapLabPy, PathLabPy,
  BraceLabCpp, MapLabCpp, PointerLabCpp, SortRecordsLabCpp, TextLabCpp,
  AskLabCpp, SwitchBoardLabCpp, GateLabCpp, JumpLabCpp, StreamLabCpp,
  BuildDeskCpp, LookupLabCpp, ModeLabCpp, PlacesLabCpp,
  CategoryLabCpp, ChronoLabCpp, ConstLabCpp, DeleterLabCpp, FiveLabCpp, MoveOnlyLabCpp, PipeLabCpp, VariantLabCpp, ViewLabCpp, WatchLabCpp,
  CatchLabCpp, FileReadLabCpp, FileWriteLabCpp, MaybeLabCpp, ParseLabCpp, RollbackLabCpp,
  ConceptLabCpp, MutantLabCpp, RecentLabCpp, SanitizerLabCpp, ShrinkLabCpp, StencilLabCpp,
  CopyLabCpp, GuardLabCpp, HeapLabCpp, LifetimeLabCpp, OwnerLabCpp, SharedLabCpp,
  AlgorithmLabCpp, CaptureLabCpp, ContainerLabCpp, IteratorLabCpp, LedgerLabCpp,
  BondLabCpp, ContractLabCpp, DispatchLabCpp, TouchLabCpp,
  AccessLabCpp, MakeLabCpp, OperatorLabCpp, PromiseLabCpp, RuleLabCpp,
  GridLabCpp, HeadDeskCpp, RangeForLabCpp, ToolLabCpp, VectorLabCpp,
  DoorLabCpp, LetterLabCpp, PatternLabCpp, StepSheetCpp, StopLabCpp,
  BuildLabCpp, CabinLabCpp, ErrorDeskCpp, PartsLabCpp,
  PartsLabRs,
  AsLabRs, CharTestLabRs, DivideLabRs, ErrorLabRs, EvalLabRs, FormatLabRs, LimitLabRs, LineLabRs, MixLabRs, MutLabRs, NamesLabRs, OrderLabRs, ParseLabRs, RouteLabRs, ShadowLabRs, StagesLabRs,
  BreakLabRs, ChainLabRs, CompareLabRs, GridLabRs, IfValueLabRs, LogicLabRs, MatchLabRs, RangeLabRs, StepLabRs,
  BorrowLabRs, CallsLabRs, IndexLabRs, LoopLabRs, MapLabRs, MutBorrowLabRs, OwnerLabRs, ScopeLabRs, TextLabRs,
  DeriveLabRsi, ErrorLabRsi, JudgeLabRsi, NewLabRsi, ParseLabRsi, PatternLabRsi, QuestionLabRsi, SelfLabRsi, StatusLabRsi, ToolLabRsi,
  BorrowTimeLabRsi, CaptureLabRsi, ConsumeLabRsi, DepartLabRsi, LifetimeLabRsi, NextLabRsi, PipeLabRsi, ViewLabRsi,
  AssertLabRsi, FileReadLabRsi, FileWriteLabRsi, PathLabRsi, RecordLabRsi, VersionLabRsi,
  BoundLabRsi, DispatchLabRsi, GroupLabRsi, ImplLabRsi, MonoLabRsi, OrderLabRsi, QueueLabRsi, SetLabRsi, SliceLabRsi, SortLabRsi,
  BuilderLabRsa, ErrorLabRsa, StateLabRsa, TestLabRsa,
  IncludeLabCpp,
  BfsLabRsa, ChannelLabRsa, DijkstraLabRsa, LockLabRsa, MoveLabRsa, ScheduleLabRsa, SendLabRsa, StepsLabRsa, TableLabRsa,
  BoxChainLabRsa, CellBorrowLabRsa, ConvertLabRsa, DropOrderLabRsa, OperatorLabRsa, RcCountLabRsa, WeakLinkLabRsa,
  CountLabRsa, GrowLabRsa, PassLabRsa, PickLabRsa, UnsafeLabRsa, PointerLabRsa, LayoutLabRsa,
  CharLabCpp, DeduceCpp, FitLabCpp, JoinLabCpp, NumberLabCpp,
  BoardLabCpp, InputLabCpp, LineLabCpp,
  GetoptsLabSh, SettingLabSh, SourceLabSh, StreamLabSh,
  CallLabSh, PermLabSh, ReturnLabSh, StopLabSh, XRayLabSh,
  AnchorLabSh, MatchLabSh, RegexLabSh, TrimLabSh,
  BuildLabSh, ExpandLabSh, TallyLabSh,
  AwkPickLabSh, GroupLabSh, RunningLabSh, WidthLabSh,
  BatchLabSh, RouteLabSh, SignalLabSh, WaitLabSh,
  LevelLabSh, ReplaceFileLabSh, StrictLabSh, TrapLabSh, TwiceLabSh,
  ArgsLabSh, AssignLabSh, CaptureLabSh, DivideLabSh, QuoteLabSh,
  CutLabSh, FindLabSh, GrepLabSh, PipeLabSh, SortLabSh,
  CaseLabSh, ChainLabSh, FileTestLabSh, SpaceLabSh,
  CopyLabSh, RedirectLabSh, RemoveLabSh, SliceLabSh, GateSh, LoopLabSh, SplitLabSh,
  ErrorReaderSh, RelaySh, ScriptLabSh, WordsSh,
  CleanLabPy, CountLabPy, DictLabPy, FilterLabPy, SetLabPy, SplitLabPy,
  CatchLabPy, PlaceLabPy, SignalLabPy, WayOutPy,
  HalveLabPy, HintLabPy, MutantLabPy, RefactorLabPy,
  DoorLabPy, HashLabPy, LayerLabPy, LookupLabPy, MemoryLabPy, PropertyLabPy, ReviewLabPy, SemverLabPy, SpeedupLabPy, TokenLabPy,
  CallRouteCpp, OverloadLabCpp, ReferenceLabCpp, ReturnLabCpp, ScopeLabCpp,
  ArgumentLabPy, CallWalkPy, NameFinderPy, ReturnLabPy,
  CartLab, QuoteLab, RepairDesk, TwoPassLab,
  ConvertLabPy, JoinLabPy, LabelLabPy, NameLabPy, NumberLabPy,
  PositionLabPy, ShareLabPy, SkipLabPy, SliceLabPy, SortKeyLabPy, TwinRowsLabPy, WorkshopLabPy,
  CompareLab, GuardLab, ShortIfLab, SwitchLab, TruthTable, WithdrawalDesk,
  BugHunt, GateGame, GridLab, RoundLab, TraceTable, TwoLoops,
  Ask, ByteCounter, Check, Code, Compare, Deeper, Exercise, FeeChange, Finish, Interview, LetterBits, LoopLab, LoopMap, MemoryLab, MessageParts, NameCheck, NewlineLab, Note, Orders, OwnWords, Parts, Pipeline, Read, Runaway, Say, StoreLab, TinyComputer, Trace, Trap, Try,
  CounterLab, DivisionLab, MixLab, NoteDispenser, WhoGoesFirst,
  NextSignPy, RoundLabPy, SwapLabPy, VanLabPy,
  BracketLabCpp, CastLabCpp, PlatformLabCpp, RoundLabCpp, StepLabCpp,
  CallLab, RowLab, SearchRace, TableLab,
  FormatLab, LeftoverLab, QueueLab, Talk,
  ArgsLabPy, LateLabPy, WithLabPy, WrapLabPy,
  CallTrip, CopyLab, ReachLab, ReadDown, ReturnLab, TowerLab,
  EndMarkLab, OverflowLab, PointerMap,
  ChainLab, ConstLab, PointerWalk, SortLab,
  GrowLab, HeapLab,
  LayoutLab, ParamLab, StructCopyLab, SwitchCoverLab,
  BuildLab, MacroLab,
  FailLab, FgetsLab, RecordLab, SplitLab,
  IncludeLab, LinkLab, MakeLab,
  BitsLab, EndianLab, OperatorLab, StatusLab,
  DeleteLab, NodeWalk, RingLab,
  DebuggerDesk, ReportReader, ShrinkLab,
  DoubleLab, HashLab, HeapDesk, MergeLab, TreeLab,
  BugCatcher, CheckLab, ClockLab,
  GitLab, WarnLab,
  InjectionLab, QueryLab, TransferLab,
  ArenaLab, CacheLab, StackLab, UbLab,
  FrameLab, ServeLab, SocketLab,
  ChunkLab, ForkLab, RaceLab, WaitLab,
  BenchLab, HotSpotLab, OptLab,
  CleanLabCai, CodeLabCai, CollectLabCai, LeakLabCai, RowLabCai, ScaleLabCai, SplitLabCai,
  BallLabCai, BatchLabCai, KnobLabCai, LineLabCai,
  BallLabAi, BatchLabAi, KnobLabAi, LineLabAi,
  NeuronLabDeep, LayerLabDeep, BendLabDeep, BackLabDeep, MatmulLabDeep, CountLabDeep, LoopLabDeep, FitLabDeep,
  ArrayLabAi, CsvLabAi, HistLabAi, TableLabAi,
  CurveLabDeep, FilterLabDeep, OutlineLabDeep, PixelLabDeep, ShapeLabDeep, SlideLabDeep, TrustLabDeep,
  ArrowLabDeep, ThresholdLabDeep, PromptLabDeep, CostLabDeep, RetryLabDeep,
  VersionLabDeep, GateLabDeep, MonitorLabDeep, FairLabDeep, PrivacyLabDeep, SafetyLabDeep, FiveLabDeep,
  CleanupLab, CouplingLab, HideLab,
  AttendLabCai, BlockLabCai, DrawLabCai, FitLabCai, FixedLabCai, LoopLabCai,
  AskLabPy, BranchLabPy, GateLabPy, RuleLabPy,
  DayLabPy, PatternLabPy, ProbeLabPy, RangeLabPy, TraceSheetPy, WhileLabPy,
  GapLabPy, InputLabPy, PrintLabPy,
  GlobLabSh, LongLineSh, LsLabSh, WalkLabSh,
  CsvLabPy, JsonTripPy, ReadLabPy, SaveLabPy, WhereLabPy,
  ArgvLabPy, DateReadLabPy, EnvLabPy, GuardLabPy, ImportLabPy, ImportWalkPy, MiddleLabPy, VersionLabPy,
  AppLabCai, DriftLabCai, GroupLabCai, SaveLabCai, SlipLabCai, TuneLabCai,
  AccuracyLabCai, ConfusionLabCai, FoldLabCai, MissLabCai, NeighbourLabCai, ThresholdLabCai,
  table: (p: ComponentProps<"table">) => <div className="table" role="group" aria-label="Table" tabIndex={0}><table {...p} /></div>,
  pre: ({ children }: { children?: ReactElement<{ children: string; className?: string }> }) =>
    <CodeView code={children!.props.children} language={children!.props.className?.replace("language-", "")} numbers={false} />,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  return { title: getLesson(p.language, p.level, p.lesson)?.title };
}

export default async function LessonPage({ params }: Props) {
  const p = await params;
  const lesson = getLesson(p.language, p.level, p.lesson);
  const course = getCourse(p.language, p.level);
  if (!lesson || !course) notFound();
  const user = await requireUser();
  const mapHref = `/learn/${p.language}/${p.level}`;
  if (courseStates(user.id, p.language, p.level, course)[lesson.id] === "locked") redirect(`${mapHref}?closed=${lesson.id}`);

  const order = course.modules.flatMap((m) => m.lessons);
  const after = order[order.findIndex((l) => l.id === lesson.id) + 1];
  const key = lessonKey(lesson);
  const progress = getProgress(user.id, key);
  // Only public parts are passed to the browser. Answers and hidden tests stay here.
  const view: LessonView = {
    ref: { language: lesson.language, level: lesson.level, lesson: lesson.id },
    title: lesson.title, courseTitle: course.title, mapHref,
    example: { code: lesson.exampleCode, stdin: lesson.example.stdin, lines: lesson.example.lines },
    demos: Object.fromEntries(Object.entries(lesson.demos).map(([n, d]) => [n, { code: lesson.demoCode[n], stdin: d.stdin }])),
    asks: lesson.asks.map(publicQuestion), check: lesson.check.map(publicQuestion),
    exercises: lesson.exercises.map((e) => publicExercise(e, lesson.starters[e.id])),
    ownWordsPrompt: lesson.ownWords.prompt,
    requiredTitles: Object.fromEntries(lesson.exercises.filter((e) => e.required).map((e) => [e.id, e.title])),
    next: after ? { title: after.title, href: writtenLessons(p.language, p.level).has(after.id) ? `${mapHref}/${after.id}` : null } : null,
  };
  const steps = await Promise.all(lesson.steps.map(async (s) => {
    const { default: Body } = await evaluate(s.mdx, { ...runtime, remarkPlugins: [remarkGfm] });
    return { id: s.id, title: s.title, body: <>
      <Body components={components} />
      {s.id === "open" && <div className="goals"><p><b>After this lesson you can:</b></p><ul>{lesson.goals.map((g) => <li key={g}>{g}</li>)}</ul><p className="small muted">About {lesson.minutes} minutes. You can stop at any time and continue later.</p></div>}
      {s.id === "judge" && <p className="small muted">Read more: {lesson.references.map((r, i) => <span key={r.url}>{i > 0 && " · "}<a href={r.url} target="_blank" rel="noreferrer">{r.title}</a></span>)}</p>}
    </> };
  }));
  return <LessonPlayer view={view} steps={steps} initial={{ furthest: progress?.furthestStep ?? 0, solved: [...solvedItems(user.id, key)], checkScore: progress?.checkScore ?? null, complete: !!progress?.completedAt }} />;
}
