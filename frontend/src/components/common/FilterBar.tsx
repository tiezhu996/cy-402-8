import { Button, DatePicker, Select, Space } from "antd";
import type { Dayjs } from "dayjs";
import { useState } from "react";
import type { CaseQuery } from "../../api/case";
import type { User } from "../../types";
import { CaseStatusLabels, CaseTypeLabels } from "../../types/enums";

type Range = [Dayjs | null, Dayjs | null] | null;

export function FilterBar({
  users,
  onChange
}: {
  users: User[];
  onChange: (query: CaseQuery) => void;
}) {
  const [query, setQuery] = useState<CaseQuery>({});

  function commit(next: CaseQuery) {
    setQuery(next);
    onChange({ ...next });
  }

  return (
    <div className="toolbar-band">
      <Space wrap>
        <Select
          allowClear
          placeholder="案件类型"
          style={{ width: 140 }}
          options={Object.entries(CaseTypeLabels).map(([value, label]) => ({ value, label }))}
          onChange={(value) => {
            const next = { ...query };
            if (value) next.type = value; else delete next.type;
            commit(next);
          }}
        />
        <Select
          allowClear
          placeholder="案件状态"
          style={{ width: 140 }}
          options={Object.entries(CaseStatusLabels).map(([value, label]) => ({ value, label }))}
          onChange={(value) => {
            const next = { ...query };
            if (value) next.status = value; else delete next.status;
            commit(next);
          }}
        />
        <Select
          allowClear
          showSearch
          optionFilterProp="label"
          placeholder="主办/协办律师"
          style={{ width: 180 }}
          options={users.map((user) => ({ value: user.id, label: user.name }))}
          onChange={(value) => {
            const next = { ...query };
            if (value) next.lawyerId = value; else delete next.lawyerId;
            commit(next);
          }}
        />
        <DatePicker.RangePicker
          onChange={(range: Range) => {
            const next = { ...query };
            if (range?.[0]) next.startDate = range[0].format("YYYY-MM-DD"); else delete next.startDate;
            if (range?.[1]) next.endDate = range[1].format("YYYY-MM-DD"); else delete next.endDate;
            commit(next);
          }}
        />
        <Button onClick={() => commit({})}>重置</Button>
      </Space>
    </div>
  );
}

