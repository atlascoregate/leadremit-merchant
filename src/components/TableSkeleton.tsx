import { Fragment } from "react";
import Card from "./Card";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const TableSkeleton: React.FC<{
  singleButton?: boolean;
  noHeaders?: boolean;
}> = ({ singleButton, noHeaders }) => {
  return (
    <Fragment>
      {!noHeaders && (
        <Fragment>
          <Skeleton width={100} className="h-2.5" />
          <Skeleton className="mb-5 mt-5 h-2.5" width={300} />
        </Fragment>
      )}

      <Card>
        <div className="flex justify-between pb-5">
          <div>
            <Skeleton width={350} className="!rounded-lg" height={40} />
          </div>

          <div className="flex gap-3">
            <Skeleton width={120} className="!rounded-lg" height={40} />
            {!singleButton && (
              <Skeleton width={120} className="!rounded-lg" height={40} />
            )}
          </div>
        </div>

        <div className="pt-5">
          {Array.from({ length: 10 }).map((_, index) => (
            <Skeleton key={index} className="h-2.5 mb-7" />
          ))}
        </div>
      </Card>
    </Fragment>
  );
};

export default TableSkeleton;
